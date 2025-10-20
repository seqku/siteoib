export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t py-10">
      <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-gray-600">
        <div>
          <h4 className="font-semibold mb-2">Use cases</h4>
          <ul className="space-y-1">
            <li>UI design</li>
            <li>UX design</li>
            <li>Wireframing</li>
            <li>Diagramming</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Explore</h4>
          <ul className="space-y-1">
            <li>Design</li>
            <li>Prototyping</li>
            <li>Features</li>
            <li>Design systems</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Resources</h4>
          <ul className="space-y-1">
            <li>Blog</li>
            <li>Best practices</li>
            <li>Color wheel</li>
            <li>Support</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Community</h4>
          <ul className="space-y-1">
            <li>Twitter</li>
            <li>LinkedIn</li>
            <li>GitHub</li>
            <li>Discord</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
