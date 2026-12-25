import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  className?: string;
};

export default function PromptLink({ children, href, onClick, target, rel, className = "" }: Props) {
  const content = (
    <>
      <span className="font-mono text-[var(--accent)] max-w-0 mr-0 overflow-hidden whitespace-nowrap transition-all duration-200 ease-out group-hover:max-w-[1em] group-hover:mr-1">
        &gt;
      </span>
      <span>{children}</span>
      <span className="hidden group-hover:inline-block w-[0.5em] h-[1em] ml-0.5 translate-y-[2px] bg-[var(--accent)] [animation:blink_1s_steps(1)_infinite]" />
    </>
  );
  const classes = `group inline-flex items-center ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
