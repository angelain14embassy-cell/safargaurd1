import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <Image 
        src="/logo.png"
        alt="Safargaurd Logo"
        width={40}
        height={40}
        className="size-10"
      />
      <h1 className="text-xl font-bold font-headline text-sidebar-foreground group-data-[collapsible=icon]:hidden">
        Safargaurd
      </h1>
    </div>
  );
}
