
const Tokens = ({ items }: { items: string[] }) => {
    return (
        <ul className="mt-8 flex flex-wrap gap-2">
            {items.map((item) => (
                <li key={item} className="font-mono text-sm text-success">
                    {item}
                </li>
            ))}
        </ul>
    );
}

export default Tokens