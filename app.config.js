// Đọc app.json rồi đưa tên app về dạng NFD (hiển thị không đổi). EAS CLI bỏ ký tự có dấu dạng NFC
// trước khi suy ra tên target Xcode, lệch với prebuild của SDK 58 ("Could not find target").
module.exports = ({ config }) => ({
  ...config,
  name: config.name.normalize("NFD"),
});
