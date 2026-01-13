export default function PolicyLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-gray-50 py-4 sm:py-10">
            <div className="mx-auto max-w-4xl bg-white p-6 sm:p-12 md:p-16 card-shadow text-black rounded-lg">
                {children}
            </div>
        </div>
    );
}