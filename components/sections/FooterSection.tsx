export default function FooterSection() {
  return (
    <footer className="px-5 pb-10 pt-6">
      <div className="mx-auto max-w-md border-t border-[#efd6e0] pt-6">
        <p className="font-serif text-2xl text-[#2d1b25]">Izzy Clawz</p>
        <p className="mt-2 text-sm text-[#6e5261]">Bartlett, Tennessee</p>

        <div className="mt-5 flex gap-4 text-sm text-[#6e5261]">
          <a href="#"
           className="underline-offset-4 hover:underline">
            Instagram
          </a>
          <a href="#" className="underline-offset-4 hover:underline">
            Book Now
          </a>
        </div>
      </div>
    </footer>
 
);
}