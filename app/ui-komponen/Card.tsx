import { ReactNode } from "react";

type CardProps = {
  title: string;
  children: ReactNode;
};

export default function Card({ title, children }: CardProps) {
  return (
    <div className="bg-white rounded-xl shadow p-6 border border-purple-100 mb-4">
      <h3 className="text-lg font-bold text-purple-700 mb-2">{title}</h3>
      <div>{children}</div>
    </div>
  );
}
