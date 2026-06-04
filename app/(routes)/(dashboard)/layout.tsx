export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex w-full h-full">
            <div className="hidden h-full xl:block w-80 xl:fixed">
                sidebar
            </div>
            <div className="w-full h-full xl:ml-80">
                Navbardashboard...
                <div className="p-6 h-max">
                    {children}
                </div>
            </div>
        </div>
    );
}