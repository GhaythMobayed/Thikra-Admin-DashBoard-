 export const getStatusColor = (status) => {
  const colors = {
    paid: "green",        // دفع ناجح
    authorized: "cyan",    // تم التفويض (محجوز)
    pending: "gold",      // قيد الانتظار
    refunded: "blue",     // تم الاسترجاع
    declined: "volcano",  // مرفوض من البنك
    failed: "red",        // فشل تقني
    cancelled: "default"  // ملغي من قبل المستخدم
  };
  
  return colors[status] || "default";
};