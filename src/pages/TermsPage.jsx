import React from 'react';
import { FileText } from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';

const TermsPage = () => {
    return (
        <PublicLayout>
            {/* Content */}
            <section className="px-6 py-16 max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <FileText className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                    <h1 className="text-4xl font-bold mb-2">Điều khoản sử dụng</h1>
                    <p className="text-slate-400">Cập nhật lần cuối: 20/12/2024</p>
                </div>

                <div className="prose prose-invert max-w-none space-y-8">
                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">1. Giới thiệu</h2>
                        <p className="text-slate-300 leading-relaxed">
                            Chào mừng bạn đến với HR Pro. Bằng việc truy cập và sử dụng dịch vụ của chúng tôi,
                            bạn đồng ý tuân thủ và bị ràng buộc bởi các điều khoản và điều kiện sau đây.
                            Vui lòng đọc kỹ trước khi sử dụng dịch vụ.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">2. Định nghĩa</h2>
                        <ul className="list-disc list-inside text-slate-300 space-y-2">
                            <li><strong>"Dịch vụ"</strong> - Nền tảng HR Pro và tất cả tính năng liên quan</li>
                            <li><strong>"Người dùng"</strong> - Cá nhân hoặc tổ chức sử dụng Dịch vụ</li>
                            <li><strong>"Nội dung"</strong> - Mọi thông tin, dữ liệu được tải lên hệ thống</li>
                            <li><strong>"Tài khoản"</strong> - Thông tin đăng nhập và hồ sơ người dùng</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">3. Đăng ký và Tài khoản</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            Để sử dụng Dịch vụ, bạn phải đăng ký tài khoản với thông tin chính xác và đầy đủ.
                            Bạn có trách nhiệm bảo mật thông tin đăng nhập và chịu trách nhiệm về mọi hoạt động
                            diễn ra dưới tài khoản của mình.
                        </p>
                        <p className="text-slate-300 leading-relaxed">
                            Chúng tôi có quyền tạm ngưng hoặc chấm dứt tài khoản nếu phát hiện vi phạm điều khoản.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">4. Quyền sở hữu trí tuệ</h2>
                        <p className="text-slate-300 leading-relaxed">
                            Tất cả nội dung, thiết kế, logo, mã nguồn của HR Pro thuộc quyền sở hữu của chúng tôi
                            và được bảo vệ bởi luật sở hữu trí tuệ. Bạn không được sao chép, phân phối hoặc
                            sử dụng cho mục đích thương mại mà không có sự đồng ý bằng văn bản.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">5. Giới hạn trách nhiệm</h2>
                        <p className="text-slate-300 leading-relaxed">
                            HR Pro cung cấp dịch vụ "nguyên trạng" và không đảm bảo rằng dịch vụ sẽ không bị gián đoạn
                            hoặc không có lỗi. Chúng tôi không chịu trách nhiệm cho bất kỳ thiệt hại trực tiếp
                            hoặc gián tiếp nào phát sinh từ việc sử dụng dịch vụ.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">6. Thanh toán và Hoàn tiền</h2>
                        <p className="text-slate-300 leading-relaxed">
                            Các gói trả phí được thanh toán theo chu kỳ tháng hoặc năm. Bạn có thể hủy bất cứ lúc nào
                            và tiếp tục sử dụng đến hết chu kỳ thanh toán. Chúng tôi không hoàn tiền cho các khoản
                            đã thanh toán, trừ trường hợp đặc biệt.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">7. Thay đổi điều khoản</h2>
                        <p className="text-slate-300 leading-relaxed">
                            Chúng tôi có quyền cập nhật điều khoản này bất cứ lúc nào. Các thay đổi sẽ có hiệu lực
                            ngay khi được đăng tải. Việc tiếp tục sử dụng dịch vụ đồng nghĩa với việc bạn chấp nhận
                            các điều khoản mới.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">8. Liên hệ</h2>
                        <p className="text-slate-300 leading-relaxed">
                            Nếu có thắc mắc về điều khoản sử dụng, vui lòng liên hệ:<br />
                            Email: legal@hrpro.vn<br />
                            Hotline: 1900 1234 56
                        </p>
                    </section>
                </div>
            </section>
        </PublicLayout>
    );
};

export default TermsPage;
