const PageLoader = ({ text = "Loading page..." }: { text?: string }) => {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="loader-dot" />
      <span>{text}</span>
    </div>
  );
};

export default PageLoader;
