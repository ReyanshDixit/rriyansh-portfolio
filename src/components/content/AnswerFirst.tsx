import type { ReactNode } from 'react';
export function AnswerFirst({children}:{children:ReactNode}){ return <section className="answer-first" data-speakable="true" aria-label="Summary">{children}</section>; }
