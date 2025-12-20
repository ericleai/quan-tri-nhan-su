import React from 'react';
import { Shield } from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';

const PrivacyPage = () => {
    return (
        <PublicLayout>
            {/* Content */}
            <section className="px-6 py-16 max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <Shield className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                    <h1 className="text-4xl font-bold mb-2">Chính sách bảo mật</h1>
                    <p className="text-slate-400">Cập nhật lần cuối: 20/12/2024</p>
                </div>

                <div className="prose prose-invert max-w-none space-y-8">
                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">1. Cam kết bảo mật</h2>
                        <p className="text-slate-300 leading-relaxed">
                            HR Pro cam kết bảo vệ quyền riêng tư và bảo mật thông tin của người dùng.
                            Chính sách này mô tả cách chúng tôi thu thập, sử dụng, lưu trữ và bảo vệ
                            dữ liệu cá nhân của bạn.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">2. Thông tin chúng tôi thu thập</h2>
                        <ul className="list-disc list-inside text-slate-300 space-y-2">
                            <li><strong>Thông tin cá nhân:</strong> Họ tên, email, số điện thoại, chức vụ</li>
                            <li><strong>Thông tin công ty:</strong> Tên công ty, ngành nghề, quy mô</li>
                            <li><strong>Dữ liệu sử dụng:</strong> Log truy cập, thao tác trong hệ thống</li>
                            <li><strong>Cookies:</strong> Phiên đăng nhập, preferences</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">3. Mục đích sử dụng dữ liệu</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">Chúng tôi sử dụng thông tin để:</p>
                        <ul className="list-disc list-inside text-slate-300 space-y-2">
                            <li>Cung cấp và cải thiện dịch vụ</li>
                            <li>Xác thực và bảo mật tài khoản</li>
                            <li>Gửi thông báo quan trọng về dịch vụ</li>
                            <li>Hỗ trợ khách hàng</li>
                            <li>Phân tích và cải thiện trải nghiệm người dùng</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">4. Bảo vệ dữ liệu</h2>
                        <p className="text-slate-300 leading-relaxed">
                            Chúng tôi áp dụng các biện pháp bảo mật tiêu chuẩn công nghiệp:
                        </p>
                        <ul className="list-disc list-inside text-slate-300 space-y-2 mt-4">
                            <li>Mã hóa SSL/TLS cho mọi kết nối</li>
                            <li>Mã hóa dữ liệu AES-256</li>
                            <li>Xác thực hai yếu tố (2FA)</li>
                            <li>Giám sát bảo mật 24/7</li>
                            <li>Backup dữ liệu định kỳ</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">5. Chia sẻ thông tin</h2>
                        <p className="text-slate-300 leading-relaxed">
                            Chúng tôi <strong>KHÔNG</strong> bán hoặc chia sẻ thông tin cá nhân cho bên thứ ba
                            vì mục đích thương mại. Thông tin chỉ được chia sẻ trong các trường hợp:
                        </p>
                        <ul className="list-disc list-inside text-slate-300 space-y-2 mt-4">
                            <li>Được sự đồng ý của bạn</li>
                            <li>Yêu cầu pháp lý từ cơ quan có thẩm quyền</li>
                            <li>Bảo vệ quyền lợi hợp pháp của HR Pro</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">6. Quyền của người dùng</h2>
                        <p className="text-slate-300 leading-relaxed">Bạn có quyền:</p>
                        <ul className="list-disc list-inside text-slate-300 space-y-2 mt-4">
                            <li>Truy cập và xem dữ liệu cá nhân</li>
                            <li>Chỉnh sửa hoặc cập nhật thông tin</li>
                            <li>Yêu cầu xóa dữ liệu (Right to be forgotten)</li>
                            <li>Xuất dữ liệu của mình</li>
                            <li>Từ chối nhận email marketing</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">7. Cookies</h2>
                        <p className="text-slate-300 leading-relaxed">
                            Chúng tôi sử dụng cookies để duy trì phiên đăng nhập và cải thiện trải nghiệm.
                            Bạn có thể tắt cookies trong cài đặt trình duyệt, tuy nhiên một số tính năng
                            có thể không hoạt động đúng.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">8. Lưu trữ dữ liệu</h2>
                        <p className="text-slate-300 leading-relaxed">
                            Dữ liệu được lưu trữ tại các datacenter bảo mật tại Việt Nam và Singapore.
                            Thời gian lưu trữ phụ thuộc vào loại dữ liệu và yêu cầu pháp lý.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-cyan-400 mb-4">9. Liên hệ</h2>
                        <p className="text-slate-300 leading-relaxed">
                            Mọi thắc mắc về chính sách bảo mật, vui lòng liên hệ:<br />
                            Email: privacy@hrpro.vn<br />
                            Hotline: 1900 1234 56
                        </p>
                    </section>
                </div>
            </section>
        </PublicLayout>
    );
};

export default PrivacyPage;
