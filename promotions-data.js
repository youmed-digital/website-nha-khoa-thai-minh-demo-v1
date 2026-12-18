// Shared wireframe records. These are illustrative service topics, not active offers.
window.PROMOTIONS=[
['Khám và chăm sóc răng miệng định kỳ','Nha khoa tổng quát và chăm sóc định kỳ'],
['Cạo vôi và chăm sóc răng miệng','Nha khoa tổng quát và chăm sóc định kỳ'],
['Thăm khám và tư vấn nhổ răng khôn','Điều trị bệnh lý và tiểu phẫu'],
['Tư vấn điều trị bệnh lý răng miệng','Điều trị bệnh lý và tiểu phẫu'],
['Niềng răng mắc cài kim loại','Chỉnh nha – Niềng răng'],
['Chỉnh nha khay trong suốt Invisalign','Invisalign – Chỉnh nha khay trong suốt'],
['Tư vấn cấy ghép Implant','Implant – Cấy ghép và phục hồi răng mất'],
['Phục hình răng sứ thẩm mỹ','Răng sứ thẩm mỹ và phục hình răng']
].map(([title,serviceCategory],index)=>{const n=String(index+1).padStart(2,'0');return {promotionId:`promotion-${n}`,slug:`promotion-${n}`,title,serviceCategory,image:null,originalPrice:null,promotionalPrice:null,discountLabel:null,shortDescription:'Nội dung minh họa — chương trình chưa được xác nhận.',startDate:null,endDate:null,status:'placeholder',detailUrl:`promotion-detail.html?id=promotion-${n}`}});
