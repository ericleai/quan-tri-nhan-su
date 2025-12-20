import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    handleReset = () => {
        if (confirm('Bạn có chắc muốn xóa toàn bộ dữ liệu mẫu và tải lại trang?')) {
            localStorage.clear();
            window.location.reload();
        }
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
                    <div className="bg-white p-8 rounded-2xl shadow-lg max-w-lg w-full text-center">
                        <h1 className="text-2xl font-bold text-red-600 mb-4">Đã xảy ra lỗi hệ thống</h1>
                        <p className="text-slate-600 mb-6">Hệ thống gặp sự cố không mong muốn. Có thể do dữ liệu cũ không tương thích.</p>

                        <div className="bg-slate-100 p-4 rounded-lg text-left mb-6 overflow-auto max-h-40 text-xs font-mono text-slate-500">
                            {this.state.error && this.state.error.toString()}
                        </div>

                        <div className="flex justify-center gap-4">
                            <button
                                onClick={() => window.location.reload()}
                                className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                            >
                                Tải lại trang
                            </button>
                            <button
                                onClick={this.handleReset}
                                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium"
                            >
                                Xóa dữ liệu cũ & Refresh
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
