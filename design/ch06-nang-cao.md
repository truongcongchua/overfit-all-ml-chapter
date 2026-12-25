# Bài 6 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (duyệt gộp như [ch06.md](ch06.md); bạn chưa đọc bản này) · bản 2 · 25/12/2026 · Bổ sung cho `ch06.md`

## 0. Nguồn và mức độ tin cậy
Chỉ đọc để lấy **dạng đề**, không lưu file vào `refs/` (chưa hỏi quyền tải). Mọi câu viết lại với dữ liệu mới.

| Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|
| [CMU 10-701 giữa kỳ 2010](https://www.cs.cmu.edu/%7Eaarti/Class/10701/exams/midterm2010f_sol.pdf), câu 5 | bản chữ, phần SVM | có | chỉ khác dạng bình phương hinge | q29, q34 |
| [CMU 10-701 giữa kỳ 2015](https://www.cs.cmu.edu/%7Eepxing/Class/10701/files/midterm_solutions.pdf), câu 5 | bản chữ, không xem hình | có | RBF viết e^{−γ‖u−v‖²}, γ = 1/(2σ) theo slide | q32 |
| [CMU 10-701 giữa kỳ 2008](https://umbc-cmsc478.github.io/fall2023-public/assets/sample-midterms/midterm2008s-solution.pdf), câu 5 | bản chữ, không xem hình | có | kernel chuẩn hóa, slide không có | chỉ tham khảo |
| [UiO IN5520 2021](https://www.uio.no/studier/emner/matnat/ifi/IN5520/h21/undervisningsmateriale/exercise-solutions/solution_in5520_exercise_svm_2021.pdf) | bản chữ | có | w₀ thay b | q32, q35 |
| [MIT, hướng dẫn giải SVM](https://www.mit.edu/~dxh/svm.html) | toàn bộ | có một ví dụ | không | q37 |
| Đề cũ IT3190 | không có | | | |

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có câu nào | Còn thiếu gì |
|---|---|---|
| Leave-one-out và số support vector | q11 (bỏ điểm) | nối với sai số ước lượng |
| Ảnh hưởng của độ rộng RBF | q21 (tính một giá trị) | chẩn đoán quá khớp, chưa khớp |
| Phạt ξ² | – | so hai kiểu phạt (slide tr.29 có ξᵏ) |
| Kernel hợp lệ | – | lập luận từ K = ⟨φ, φ⟩ |
| Một điểm mới có đổi nghiệm không | q11 (một chiều) | dùng KKT khi không thấy dữ liệu cũ |
| Nghiệm theo C | q14, q15 | tìm nghiệm như hàm của C |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| MT9 | dùng "chỉ support vector quyết định nghiệm" để đoán leave-one-out và tác động của điểm mới | Phân tích | LOO là áp dụng tr.25; đề ghi định nghĩa |
| MT10 | chẩn đoán σ, C, thang đo thuộc tính, quy trình thí nghiệm | Đánh giá | không |
| MT11 | kiểm một hàm có là kernel không; tính khoảng cách trong không gian đặc trưng | Phân tích | một phần, từ Eq.37 |
| MT12 | viết nghiệm lề mềm theo C | Phân tích | không |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài sau bổ sung |
|---|---|---|
| 1 / 2 / 3 / 4 | 0 / 0 / 3 / 8 | 1 / 14 / 17 / 9 = 41 |

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Đủ phương án nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q29 | 9 | 4 | scenario | Một chiều − {0, 2}, + {5, 9}, lề cứng. Bỏ từng mẫu: ngưỡng, nhãn đoán; sai số LOO; rồi tập khác r = 200, 14 SV | ngưỡng 3.5, 2.5, 5.5, 3.5; nhãn −1, −1, −1, 1; 0.25; ≤ 7% | đúng bằng 7% (bỏ SV không chắc bị sai); ít nhất 7% (ngược chiều); 0% (lẫn với lỗi huấn luyện) | 20, 25 |
| q30 | 11 | 4 | multi | x, z ∈ R: hàm nào là kernel | xz; (xz+1)²; 4x²z² | xz − 1: K(0,0) = −1; −(x−z)²: K(x,x) = 0 buộc φ = 0 nhưng K(0,1) = −1 | 45–47 |
| q31 | 11 | 3 | table | ‖φ(x) − φ(z)‖²: (a) RBF σ = 2, x=(0,1), z=(2,1); (b) (⟨x·z⟩+1)², x=(1,0), z=(0,2) | 1.264 (0.002); 27 (0) | khoảng cách gốc 4, 5; quên hệ số 2: 1.632, 28; lấy căn 1.124 | 45, 47 |
| q32 | 10 | 4 | scenario | Số liệu chạy thật: 200 mẫu, hai lớp tròn lồng nhau, 8% nhãn nhiễu, C = 1; RBF σ = 0.001, 1, 100 và tuyến tính → QK/VD/CK; cách sửa σ = 0.001 | QK, VD, CK, CK; tăng σ | tăng C; giảm σ; giữ vì train 100% | 37, 47 |
| q33 | 10 | 4 | scenario | − (0,0), + (1,2); z = (0,2); nhân x₁ với 10 | f 0.6 → −0.923 (0.002); chuẩn hóa bằng thống kê tập huấn luyện | SVM bất biến thang đo; tăng C; đổi kernel | 12, 14 |
| q34 | 12 | 3 | table | ξ: A = (2, 0, 0, 0), B = (0.6 ×4), cùng w; phạt Σξ và Σξ² | 2, 2.4 → A; 4, 1.44 → B (0) | cho rằng hai cách phạt xếp hạng như nhau | 29 |
| q35 | 12 | 3 | table | Một chiều − {0,1}, + {3,4}, C = 0.05 và 0.025, mọi α = C | w 0.3, 0.15; lề 6.667, 13.333 (0.01) | lề giảm khi C giảm; lề cứng w = 1 | 32, 36 |
| q36 | 10 | 4 | multi | Quy trình 5 bước, tìm bước sai | B1 chuẩn hóa trên toàn bộ; B2 mã 1-2-3; B5 chọn σ trên tập kiểm tra | B3 one-vs-one; B4 chọn C trên validation | 37, 48 |
| q37 | 9 | 4 | multi | Lề cứng, f(x) = x₁ − 2x₂ + 1; thêm một điểm, nghiệm có đổi không | (2, 1.25)+ và (−1, 0)− | (3,1)+ f=2; (2,1)+ f=1 đúng trên lề; (0,2)− f=−3 | 20, 21 |

### Tự luận
| ID | Đề | Lời giải mẫu | Thang điểm (10) | Cũng chấp nhận | Sai lầm hay gặp |
|---|---|---|---|---|---|
| tl3 (MT12, mức 4) | − {0, 2, 2}, + {3, 8, 9}: nghiệm theo C | lề cứng w = 2, b = −5, lề 1. Với f(2) = −1: J = w²/2 + C(2 − w) → w = C khi 1/3 ≤ C ≤ 2. C = 0.5: ngưỡng 4, ξ = 1.5; C = 1.5: ngưỡng 2.667, ξ = 0.5. x = 3.5: −1 / +1. Từ C = 2 trùng lề cứng | lề cứng 2 · J và w = C 3 · hai giá trị C 3 · dự đoán và mốc C = 2 2 | giải qua α: w = 3C − 2C | cho rằng lề mềm luôn khác lề cứng |
| tl4 (MT7, mức 4) | XOR kéo dãn (2,1)+, (−2,−1)+, (2,−1)−, (−2,1)−, K = ⟨x·z⟩², α bằng nhau | K = 25, 25, 9; L_D = 4a − 64a²; a = 1/32; f(z) = z₁z₂/2; f(3,−2) = −3; ‖w‖² = Σα = 1/8, lề 5.657 | kernel 2 · L_D và a 4 · f và b 3 · lề 1 | viết φ rồi tính w = (0, 0, √2/4) | quên cặp i = j; → L_D = 4a − 14a², a = 0.143 |

## 5. Ngân hàng nhiễu mới
S18 LOO bằng lỗi huấn luyện (q29) · S19 chỉ cần K(x,x) ≥ 0 là kernel (q30) · S20 train 100% là tốt (q32) · S21 SVM không phụ thuộc thang đo (q33) · S22 mọi kiểu phạt xếp hạng như nhau (q34) · S23 chọn siêu tham số trên tập kiểm tra (q36) · S24 thêm điểm nào nghiệm cũng đổi (q37).

## 6. Kiểm đáp án
Cùng script `check-ch06.js`: KKT cho q29, q33, q35, tl3, tl4; q30 so K với φ tường minh trên lưới điểm và kiểm hai phản ví dụ; q37 kiểm KKT với α mới bằng 0. Số liệu q32 từ scikit-learn 1.7.2, `numpy.random.default_rng(7)`, chạy một lần. Nghiệm trên dữ liệu đầy đủ của q29, q33, q35, tl3, tl4 đã đối chiếu với `SVC`; các tập con khi bỏ mẫu ở q29 chỉ kiểm bằng KKT.

## 7. Cách hiển thị, thẻ `tags` mới
Thẻ mới: `svm`, `le-mem`. Không cần hình.

## 8. Cần bạn quyết định
1. Leave-one-out (q29) và tính hợp lệ của kernel (q30) vượt slide một chút; lời giải ghi "mở rộng ngoài slide".
2. Có muốn tải các đề ở mục 0 vào `refs/` để dùng lâu dài không.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như mục 10 | Claude, theo yêu cầu tự duyệt |

## 10. Kết quả rà soát
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | tl3 | chỉ có một mẫu âm tại x = 2 thì α = C ở cả hai điểm, b không duy nhất nên ngưỡng mơ hồ | thêm một mẫu âm nữa tại x = 2, khi đó 0 < α < C và f(2) = −1 | đã sửa |
| Nặng | q35 | b không duy nhất khi mọi α = C | chỉ hỏi w và lề; lời giải nói rõ | đã sửa |
| Vừa | q35 | α = C đã cho nên chỉ còn thế số, không phải mức 4 | hạ xuống mức 3 | đã sửa |
| Vừa | tl4 | α của lề cứng không duy nhất vì φ(x) = φ(−x) | đề cho biết lấy nghiệm có α bằng nhau | đã sửa |
| Vừa | q30 | mẹo "K(x,x) ≥ 0" | thêm −(x − z)², vượt qua mẹo đó nhưng vẫn sai | đã sửa |
| Vừa | q32 | σ rất lớn và tuyến tính có thể trông giống nhau | cả hai cùng mã CK, không hỏi phân biệt | đã sửa |
| Nhẹ | q29 | thuật ngữ LOO chưa có trong slide 6 | định nghĩa trong đề | đã sửa |
