export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">About Us</h1>
        <div className="prose prose-lg">
          <p>This is the about page. You can add information about your blog here.</p>
        </div>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'About',
};