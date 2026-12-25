import { Suspense, lazy } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ClipboardCheck, FileUp, MessageSquare, Send, UserRound } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const NewApplication = lazy(() => import('./NewApplication'));

/** Only these roles complete the application form; students never do. */
export const canCompleteApplicationForm = (role?: string | null) =>
  role === 'agent' || role === 'staff' || role === 'admin';

const STEPS = [
  {
    icon: UserRound,
    title: 'Complete your profile',
    detail: 'Tell us about yourself, your education and what you would like to study.',
  },
  {
    icon: FileUp,
    title: 'Upload your documents',
    detail: 'Add your certificates, passport and the other documents we ask for.',
  },
  {
    icon: Send,
    title: 'We select courses and apply for you',
    detail: 'Your adviser chooses suitable courses with you and submits every application on your behalf.',
  },
  {
    icon: ClipboardCheck,
    title: 'Follow your progress',
    detail: 'Your adviser keeps you updated through Messages and lets you know when anything is needed.',
  },
];

export function ApplicationsHandledForYou() {
  const [searchParams] = useSearchParams();
  const hasCourse = Boolean(searchParams.get('program'));

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-8">
      <header className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">Applications</p>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">We handle your applications for you</h1>
        <p className="text-muted-foreground">
          You do not need to fill in any application forms. The UniDoxia admissions team selects the right
          courses with you and submits each application on your behalf, so nothing is missed.
        </p>
      </header>

      {hasCourse && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <p className="text-sm">
              Interested in a particular course? Let your adviser know and we will include it when we apply for you.
            </p>
            <Button asChild size="sm" className="shrink-0">
              <Link to="/student/messages">
                <MessageSquare className="mr-2 h-4 w-4" />
                Tell my adviser
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-4 sm:p-6">
          <ol className="space-y-5">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <step.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 space-y-1">
                  <h2 className="text-base font-semibold">
                    {index + 1}. {step.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button asChild>
          <Link to="/student/dashboard">Go to my dashboard</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/student/documents">Upload documents</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/courses">Browse courses</Link>
        </Button>
        {!hasCourse && (
          <Button asChild variant="ghost">
            <Link to="/student/messages">Message my adviser</Link>
          </Button>
        )}
      </div>
    </div>
  );
}

/**
 * Entry point for /student/applications/new. Students see how UniDoxia applies
 * for them; agents and staff (who open this route for a student) get the form.
 */
export default function StudentApplicationEntry() {
  const { profile, loading } = useAuth();
  const loadingState = <p role="status" className="p-6 text-sm text-muted-foreground">Loading…</p>;

  if (loading) return loadingState;
  if (!canCompleteApplicationForm(profile?.role)) return <ApplicationsHandledForYou />;

  return (
    <Suspense fallback={loadingState}>
      <NewApplication />
    </Suspense>
  );
}
