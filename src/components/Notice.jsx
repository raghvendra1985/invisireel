const Notice = ({ message, onDismiss }) => {
  if (!message) return null

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 text-sm text-gray-200 flex items-start justify-between gap-4">
      <p>{message}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="text-gray-400 hover:text-white text-lg leading-none"
          aria-label="Dismiss notice"
        >
          ×
        </button>
      )}
    </div>
  )
}

export default Notice
