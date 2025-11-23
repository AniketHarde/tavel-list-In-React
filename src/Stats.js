export default function Stats({ items }) {
  if (!items.length) {
    return (
      <footer className="stats">
        <em>Start adding some items to your packing list.</em>
      </footer>
    );
  }

  const allItems = items.length;
  const packedItems = items.filter((item) => item.packed).length;
  const percentage = Math.round((packedItems / allItems) * 100);

  return (
    <footer className="stats">
      <em>
        You have {allItems} items on your list. And you already packed{" "}
        {packedItems} ({percentage}%)
      </em>
    </footer>
  );
}
