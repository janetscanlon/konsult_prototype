export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Konsult Korea</h3>
            <p>
              Your trusted partner for South Korea travel and immigration
              services.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <p>Email: info@konsultkorea.com</p>
            <p>Phone: +82-2-123-4567</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <p>Social media links coming soon</p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p>&copy; 2026 Konsult Korea. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
