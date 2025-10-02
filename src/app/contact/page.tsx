export default function Contact() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center p-6">
      <h1 className="text-3xl font-bold text-purple-600 mb-4">ہم سے رابطہ کریں</h1>
      <p className="max-w-xl text-lg mb-6">
        کیا آپ کے ذہن میں سوالات ہیں؟ ہم آپ کی بات سننے کے منتظر ہیں۔
      </p>
      <form className="flex flex-col gap-4 w-full max-w-md">
        <input
          type="text"
          placeholder="آپ کا نام"
          className="border rounded-lg p-2"
        />
        <input
          type="email"
          placeholder="آپ کا ای میل"
          className="border rounded-lg p-2"
        />
        <textarea
          placeholder="آپ کا پیغام"
          className="border rounded-lg p-2"
          rows={4}
        />
        <button
          type="submit"
          className="bg-purple-600 text-white rounded-lg p-2 hover:bg-purple-700"
        >
          بھیجیں
        </button>
      </form>
    </main>
  );
}
