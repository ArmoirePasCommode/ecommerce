type ProductLayoutProps = {
  children: React.ReactNode;
  similar: React.ReactNode;
  sponsored: React.ReactNode;
};

export default function ProductLayout({
  children,
  similar,
  sponsored,
}: ProductLayoutProps) {
  return (
    <>
      {children}
      {similar}
      {sponsored}
    </>
  );
}
