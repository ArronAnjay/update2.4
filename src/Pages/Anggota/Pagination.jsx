"use client"

export default function Pagination({ currentPage, totalPages, onPrevious, onNext, onPageClick }) {
  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 6

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      pages.push(1)
      if (currentPage > 3) pages.push("...")
      for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
        if (!pages.includes(i)) pages.push(i)
      }
      if (currentPage < totalPages - 2) pages.push("...")
      pages.push(totalPages)
    }

    return pages
  }

  return (
    <div className="flex items-center justify-center gap-2">
      <button
        onClick={onPrevious}
        disabled={currentPage === 1}
        className="t3 px-3 py-2 rounded border border-gray-300 text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Previous
      </button>

      <div className="flex gap-1">
        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === "number" && onPageClick(page)}
            disabled={page === "..."}
            className={`t3 px-3 py-2 rounded text-sm font-medium transition-colors ${
              page === currentPage
                ? "bg-blue-500 text-white"
                : page === "..."
                  ? "cursor-default"
                  : "border border-gray-300  hover:bg-gray-50"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={currentPage === totalPages}
        className="t3 px-3 py-2 rounded border border-gray-300  text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Next
      </button>
    </div>
  )
}
