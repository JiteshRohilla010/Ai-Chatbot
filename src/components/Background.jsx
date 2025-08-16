export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 bg-gradient-animated">
      {/* Blurred glowing circles */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
      <div className="absolute bottom-20 right-10 w-56 h-56 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
    </div>
  );
}
