const HeadLinePrompt = ({ command }: { command: string }) => {
    return (
      <p className="truncate font-mono text-sm">
        <span className="text-success">marcellin-rabe</span>
        <span className="text-muted-foreground">@portfolio</span>
        <span className="text-info">:~/portfolio</span>
        <span className="text-muted-foreground">$ </span>
        <span>{command}</span>
      </p>
    );
  }

  export default HeadLinePrompt;