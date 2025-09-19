import { Logo } from '@/components/logo';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-4 bg-background">
      <div className="animated-background">
        <div className="books-layer">
          <div className="book book-1"></div>
          <div className="book book-2"></div>
          <div className="book book-3"></div>
          <div className="book book-4"></div>
          <div className="book book-5"></div>
        </div>
        <div className="students-layer">
          <div className="student-group group-1">
            <div className="student"></div>
            <div className="student"></div>
            <div className="student"></div>
          </div>
          <div className="student-group group-2">
            <div className="student"></div>
            <div className="student"></div>
            <div className="student"></div>
            <div className="student"></div>
          </div>
          <div className="student-group group-3">
            <div className="student"></div>
            <div className="student"></div>
          </div>
        </div>
      </div>
       <div className="absolute top-8 z-10">
            <Logo />
        </div>
      <div className="w-full max-w-sm z-10">
        {children}
      </div>
    </div>
  );
}
