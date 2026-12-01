export const BackgroundDecorations = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute -top-10 -right-8 size-96 bg-primary/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen animate-pulse" />
      <div className="absolute -bottom-10 -left-10 size-96 bg-primary/5 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen" />
    </div>
  );
};
