// Demo records only. Names, qualifications, work history and images are not verified clinician facts.
const demoSpecialties=[
 ['Nha khoa tổng quát','Chăm sóc và dự phòng răng miệng','Thăm khám tổng quát, hướng dẫn chăm sóc răng miệng và theo dõi định kỳ.'],
 ['Điều trị bệnh lý răng miệng','Điều trị và bảo tồn','Đánh giá tình trạng răng miệng, tư vấn hướng điều trị và theo dõi sau chăm sóc.'],
 ['Chỉnh nha – niềng răng','Chỉnh nha','Đánh giá khớp cắn, trao đổi mục tiêu chỉnh nha và theo dõi tiến trình.'],
 ['Chỉnh nha khay trong suốt','Chỉnh nha','Tư vấn lựa chọn phương án chỉnh nha và hướng dẫn sử dụng khay trong suốt.'],
 ['Phục hồi răng mất','Phục hình','Tư vấn phương án phục hồi chức năng ăn nhai theo tình trạng từng khách hàng.'],
 ['Răng sứ thẩm mỹ','Thẩm mỹ và phục hình','Tư vấn định hướng phục hình răng dựa trên nhu cầu và tình trạng răng miệng.']
];
window.DOCTORS=Array.from({length:8},(_,index)=>{
 const n=String(index+1).padStart(2,'0');
 const demo=index<6;
 const [specialty,focus,summary]=demo?demoSpecialties[index]:['Chờ thông tin xác thực','Chờ thông tin xác thực','Hồ sơ đang chờ phòng khám cung cấp.'];
 return {
  doctorId:`doctor-${n}`,slug:`doctor-${n}`,
  displayName:`Bác sĩ ${n} — ${demo?'Hồ sơ minh họa':'Placeholder'}`,
  portrait:demo?`assets/doctor-model-${n}.webp`:null,
  degree:demo?'Bác sĩ Răng Hàm Mặt · nội dung mẫu':'Chờ thông tin xác thực',
  professionalTitle:demo?`Định hướng: ${focus}`:'Chờ thông tin xác thực',
  specialty,experience:demo?'Thời gian công tác: chờ xác thực':'Chờ thông tin xác thực',
  biography:demo?`Hồ sơ minh họa cho vị trí ${focus.toLowerCase()} tại Nha khoa Thái Minh. ${summary} Tên bác sĩ, quá trình đào tạo và kinh nghiệm thực tế sẽ được cập nhật sau khi phòng khám xác nhận.`:'Professional Biography Placeholder',
  education:demo?[{time:'Thông tin mẫu',institution:'Cơ sở đào tạo: chờ xác thực',major:'Ngành Răng Hàm Mặt — nội dung minh họa',degree:'Văn bằng và thời gian cấp: chờ xác thực'}]:[{time:'Thời gian — Placeholder',institution:'Đơn vị đào tạo — Placeholder',major:'Chuyên ngành — Placeholder',degree:'Văn bằng — Placeholder'}],
  workHistory:demo?[{time:'Thông tin mẫu',organization:'Đơn vị công tác: chờ xác thực',role:`Định hướng chuyên môn: ${focus}`,scope:'Thời gian và vai trò thực tế: chờ xác thực'}]:[{time:'Thời gian — Placeholder',organization:'Đơn vị công tác — Placeholder',role:'Chức vụ — Placeholder',scope:'Phạm vi chuyên môn — Placeholder'}],
  expertise:demo?[{name:focus,description:summary}]:[{name:'Chuyên môn — Placeholder',description:'Mô tả ngắn — Placeholder'}],
  certificates:demo?[{name:'Hồ sơ bằng cấp — bản trình bày minh họa',issuer:'Đơn vị cấp: chờ xác thực',date:'Thời gian cấp: chờ xác thực',description:'Hình minh họa bố cục. Chưa phải bằng cấp hoặc chứng chỉ của bác sĩ.',image:`assets/doctor-credential-demo-${n}.svg`}]:[{name:'Bằng cấp / chứng chỉ — Placeholder',issuer:'Đơn vị cấp — Placeholder',date:'Thời gian cấp — Placeholder',description:'Mô tả — Placeholder'}],
  videos:[{title:'Video chia sẻ — chờ cập nhật',description:'Tư liệu của bác sĩ sẽ được bổ sung khi phòng khám cung cấp.'}]
 };
});
window.doctorUrl=(doctor,booking=false)=>`doctor-profile.html?id=${encodeURIComponent(doctor.doctorId)}${booking?'#booking':''}`;
