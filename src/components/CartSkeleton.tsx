import React from 'react'

export default function CartSkeleton() {
    return (
        <div className="space-y-4 animate-pulse">
            {[1, 2, 3].map(i => (
                <div
                    key={i}
                    className="flex gap-4 bg-white p-4 rounded-xl shadow-sm"
                >
                    <div className="w-[100px] h-[80px] bg-gray-200 rounded-lg" />
                    <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-1/3" />
                        <div className="h-3 bg-gray-200 rounded w-1/4" />
                    </div>
                </div>
            ))}
            <div className="flex justify-end mt-6">
                <div className="h-6 w-40 bg-gray-200 rounded" />
            </div>
        </div>
    );

}
