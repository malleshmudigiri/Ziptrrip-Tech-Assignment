const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>
      <p className="mt-3 text-gray-600">Loading...</p>
    </div>
  );
};

export default Loader;