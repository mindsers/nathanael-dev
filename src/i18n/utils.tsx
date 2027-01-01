import { ReactNode } from "react";

export const rawHTMLDefaults = {
    p: (chunks: ReactNode): ReactNode => <p>{chunks}</p>,
    strong: (chunks: ReactNode): ReactNode => <strong>{chunks}</strong>,
    h2: (chunks: ReactNode): ReactNode => <h2>{chunks}</h2>,
    h3: (chunks: ReactNode): ReactNode => <h3>{chunks}</h3>,
    ul: (chunks: ReactNode): ReactNode => <ul>{chunks}</ul>,
    li: (chunks: ReactNode): ReactNode => <li>{chunks}</li>,
}