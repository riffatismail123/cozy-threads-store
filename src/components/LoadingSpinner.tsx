export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-50" role="status" aria-label="Loading">
      <div className="relative">
        {/* Outer ring */}
        <div className="w-16 h-16 border-4 border-indigo-200 rounded-full"></div>
        
        {/* Inner spinning ring */}
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
        
        {/* Center dot */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-3 h-3 bg-indigo-600 rounded-full animate-pulse"></div>
        </div>
      </div>
      <span className="sr-only">Loading content...</span>
    </div>
  )
}

// Different sizes
export function SmallSpinner() {
  return (
    <div className="flex items-center justify-center" role="status" aria-label="Loading">
      <div className="w-8 h-8 border-2 border-indigo-200 rounded-full"></div>
      <div className="absolute w-8 h-8 border-2 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
      <span className="sr-only">Loading...</span>
    </div>
  )
}

// Page loader
export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-75 flex items-center justify-center z-50" role="alert" aria-busy="true">
      <div className="text-center">
        <LoadingSpinner />
        <p className="mt-4 text-gray-600 animate-pulse">Loading CozyThreads...</p>
      </div>
    </div>
  )
}

// Skeleton loader for products
export function ProductSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-200"></div>
      <div className="p-4">
        <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-2/3 mb-3"></div>
        <div className="flex justify-between items-center">
          <div className="h-6 bg-gray-200 rounded w-20"></div>
          <div className="h-8 bg-gray-200 rounded w-24"></div>
        </div>
      </div>
    </div>
  )
}