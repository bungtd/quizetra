'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Image as ImageIcon, Trash, Edit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
  addDocumentNonBlocking,
  updateDocumentNonBlocking,
  deleteDocumentNonBlocking
} from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const questionSchema = z.object({
  text: z.string().min(1, 'Question text is required.'),
  imageUri: z.string().url().optional().or(z.literal('')),
  answers: z
    .array(
      z.object({
        text: z.string().min(1, 'Answer text is required.'),
        imageUri: z.string().url().optional().or(z.literal('')),
      })
    )
    .min(4, 'Must have 4 answers.')
    .max(4, 'Must have 4 answers.'),
  correctAnswerIndex: z.coerce.number().min(0).max(3),
});

type QuestionFormValues = z.infer<typeof questionSchema>;

function QuestionDialog({ question, children }: { question?: any, children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<QuestionFormValues>({
    resolver: zodResolver(questionSchema),
    defaultValues: question
      ? {
          text: question.text,
          imageUri: question.imageUri || '',
          answers: question.answers.map((ans: string, index: number) => ({ text: ans, imageUri: question.answerImageUris?.[index] || '' })),
          correctAnswerIndex: question.correctAnswerIndex,
        }
      : {
          text: '',
          imageUri: '',
          answers: Array.from({ length: 4 }).map(() => ({ text: '', imageUri: '' })),
          correctAnswerIndex: 0,
        },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "answers",
  });

  const onSubmit = async (data: QuestionFormValues) => {
    if (!firestore) return;
    try {
      const questionData = {
        text: data.text,
        imageUri: data.imageUri,
        answers: data.answers.map(a => a.text),
        answerImageUris: data.answers.map(a => a.imageUri),
        correctAnswerIndex: data.correctAnswerIndex,
      };

      if (question) {
        const questionRef = doc(firestore, 'questions', question.id);
        updateDocumentNonBlocking(questionRef, questionData);
        toast({ title: 'Success', description: 'Question updated successfully.' });
      } else {
        const collectionRef = collection(firestore, 'questions');
        addDocumentNonBlocking(collectionRef, questionData);
        toast({ title: 'Success', description: 'Question added successfully.' });
      }
      setOpen(false);
      form.reset();
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Something went wrong.' });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{question ? 'Edit Question' : 'Add New Question'}</DialogTitle>
          <DialogDescription>
            {question ? 'Update the details of the question.' : 'Fill in the details to add a new question to the bank.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto pr-4">
            <FormField
              control={form.control}
              name="text"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Question Text</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., What is the capital of France?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="imageUri"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Question Image URL (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/image.png" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <h4 className="font-semibold pt-4">Answers</h4>
            <div className="space-y-4">
              {fields.map((item, index) => (
                <div key={item.id} className="p-3 border rounded-md relative space-y-2">
                    <div className="flex items-center gap-2">
                        <input 
                            type="radio" 
                            {...form.register('correctAnswerIndex')} 
                            value={index} 
                            id={`correct-answer-${index}`} 
                            className="size-4"
                        />
                         <Label htmlFor={`correct-answer-${index}`} className="font-medium">
                            Answer {index + 1} (Mark as correct)
                        </Label>
                    </div>
                  <FormField
                    control={form.control}
                    name={`answers.${index}.text`}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder={`Answer option ${index + 1}`} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name={`answers.${index}.imageUri`}
                    render={({ field }) => (
                      <FormItem>
                         <FormControl>
                            <Input placeholder={`Image URL for answer ${index + 1} (Optional)`} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              ))}
            </div>

            <DialogFooter>
              <Button type="submit">
                {question ? 'Save Changes' : 'Add Question'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

const QuestionRowActions = ({ question }: { question: any }) => {
    const firestore = useFirestore();
    const { toast } = useToast();

    const handleDelete = () => {
        if(!firestore) return;
        const confirmed = window.confirm("Are you sure you want to delete this question?");
        if(confirmed) {
            const questionRef = doc(firestore, 'questions', question.id);
            deleteDocumentNonBlocking(questionRef);
            toast({title: "Question Deleted", description: "The question has been removed."})
        }
    }

    return (
        <QuestionDialog question={question}>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        <span>Edit</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleDelete} className="text-red-500 focus:text-red-500">
                        <Trash className="mr-2 h-4 w-4" />
                        <span>Delete</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </QuestionDialog>
    )
}

export default function AdminQuestionsPage() {
  const firestore = useFirestore();
  const questionsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'questions'), orderBy('text'));
  }, [firestore]);
  const { data: questions, isLoading } = useCollection(questionsQuery);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Question Bank</h2>
          <p className="text-muted-foreground">
            Manage all the questions for your quizzes.
          </p>
        </div>
        <QuestionDialog>
            <Button>
                <PlusCircle className="mr-2" />
                Add Question
            </Button>
        </QuestionDialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Questions</CardTitle>
          <CardDescription>
            A list of all questions currently in the database.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[70%]">Question</TableHead>
                  <TableHead className="hidden md:table-cell">Answers</TableHead>
                  <TableHead>Correct</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell>
                        <Skeleton className="h-5 w-3/4" />
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <Skeleton className="h-5 w-24" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-5 w-10" />
                      </TableCell>
                      <TableCell className="text-right">
                        <Skeleton className="h-8 w-8 ml-auto" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : questions && questions.length > 0 ? (
                  questions.map((q) => (
                    <TableRow key={q.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                            {q.imageUri && <ImageIcon className="size-4 text-muted-foreground" />}
                            <span>{q.text}</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">{q.answers.length}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{q.correctAnswerIndex + 1}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <QuestionRowActions question={q} />
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="h-24 text-center text-muted-foreground"
                    >
                      No questions found. Add one to get started.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
