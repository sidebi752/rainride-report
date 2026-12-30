function FilterButtons({ options, value, onChange }) {
  return (
    <div className="filters">
      {options.map((name) => (
        <button
          key={name}
          type="button"
          className="filter-button"
          aria-pressed={value === name}
          onClick={() => onChange(name)}
        >
          {name}
        </button>
      ))}
    </div>
  )
}

export default FilterButtons