import BusinessRegistrationForm from "@/components/listings/BusinessRegistrationForm"

export default function RegisterBusinessPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-2">
          Register Your Business
        </h1>

        <p className="text-center text-gray-600 mb-10">
          Join LocalLink and connect with customers in your area.
        </p>

        <BusinessRegistrationForm />
      </div>
    </main>
  );
}