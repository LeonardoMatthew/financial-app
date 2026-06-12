interface EmptyStateProps {
  emoji?: string;
  message: string;
}

export function EmptyState({ emoji = '📭', message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <span className="text-5xl mb-3">{emoji}</span>
      <p className="text-gray-500 dark:text-white">{message}</p>
    </div>
  );
}
