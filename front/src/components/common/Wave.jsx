// موجة بتفصل بين قسمين. اللون بيتحدد بـ text-... (مثلاً text-page أو text-section)
// الموجة بتملا اللي تحتها باللون ده، واللي فوقها شفاف
function Wave({ className = "" }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="currentColor"
      className={`-mb-px block h-10 w-full sm:h-16 ${className}`}
    >
      <path d="M0 45 C180 5 360 5 540 45 S900 85 1080 45 S1320 15 1440 45 V90 H0 Z" />
    </svg>
  );
}

export default Wave;
