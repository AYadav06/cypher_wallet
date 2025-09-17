import { ModeToggle } from "./ui/theme-button";

export default function Navbar(){

return <nav className="h-12 px-20 items-center w-screen flex justify-between text-2xl mt-2">
<h2>Cypher </h2>
<ModeToggle />
</nav>
}