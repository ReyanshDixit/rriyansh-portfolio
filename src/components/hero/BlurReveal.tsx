import { Fragment, type CSSProperties } from "react";

// Preserve the original letter-by-letter blur reveal, without changing layout.
export function BlurReveal({ children }: { children: string }) {
  let index = 0;
  return (
    <span className="blur-reveal">
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(" ").map((word, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="blur-word">
              {Array.from(word, (letter, j) => (
                <span
                  key={j}
                  className="blur-letter"
                  style={{ "--letter-delay": `${index++ * 20}ms` } as CSSProperties}
                >{letter}</span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
