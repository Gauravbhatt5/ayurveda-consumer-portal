
const ProductHighlights = ({ highlights }) => (
    <ul className="flex flex-wrap gap-2 mt-2">
        {highlights.map((point, idx) => (
            <li key={idx} className="bg-green-100 px-2 py-1 rounded text-xs text-green-900">
                {point}
            </li>
        ))}
    </ul>
);

export default ProductHighlights;
