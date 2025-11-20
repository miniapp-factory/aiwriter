"use client";

import { FC } from "react";

interface ParagraphProps {
  topic: string;
}

export const Paragraph: FC<ParagraphProps> = ({ topic }) => (
  <p className="text-base">
    Here is a short paragraph about {topic} in a clear style.
  </p>
);
