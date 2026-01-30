export default function Page() {
  return (
    <section className="my-8 max-w-lg mx-auto gap-3">
      <div className="pt-10">
        <div className="border min-h-[200px] border-gray-300 p-4 text-center rounded-md">
          <p className="text-7xl my-3">
            <i className="bi bi-check-circle text-green-500"></i>
          </p>
          <p className="text-3xl font-medium">Application Submitted</p>
          <p className="w-10/12 mx-auto text-lg my-2">
            You have successfully applied for a designer role at setapat we will
            review your application and get back to you as soon as possible{" "}
          </p>
        </div>
      </div>
    </section>
  );
}
