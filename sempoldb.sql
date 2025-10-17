-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 17, 2025 at 12:14 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sempoldb`
--

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED DEFAULT NULL,
  `total` decimal(10,2) NOT NULL CHECK (`total` >= 0),
  `status` enum('pending','processing','completed','cancelled') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `payment_method` varchar(255) NOT NULL DEFAULT 'Belum Diketahui',
  `shipping_method` varchar(255) NOT NULL DEFAULT 'Reguler',
  `shipping_address` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `total`, `status`, `created_at`, `payment_method`, `shipping_method`, `shipping_address`) VALUES
(1, 5, 5000.00, 'pending', '2025-10-13 14:02:11', 'Bayar di Tempat (COD)', 'Reguler', 'kajgsajd (ALWI ASSEGAF HARIANJA - 0812312836)'),
(2, 1, 5000.00, 'processing', '2025-10-13 14:27:26', 'Bayar di Tempat (COD)', 'Reguler', 'Kirana Cibitung (ALDY SYAHPUTRA HARIANJA - 085776756791)'),
(3, 1, 5000.00, 'completed', '2025-10-13 14:29:51', 'Bayar di Tempat (COD)', 'Reguler', 'Kirana Cibitung (ALDY SYAHPUTRA HARIANJA - 085776756791)'),
(4, 1, 12000.00, 'pending', '2025-10-13 16:08:05', 'Bayar di Tempat (COD)', 'Reguler', 'Kirana Cibitung (ALDY SYAHPUTRA HARIANJA - 085776756791)'),
(5, 1, 5000.00, 'completed', '2025-10-13 16:12:00', 'Bayar di Tempat (COD)', 'Reguler', 'Kirana Cibitung (ALDY SYAHPUTRA HARIANJA - 085776756791)'),
(6, 1, 5000.00, 'completed', '2025-10-13 16:16:35', 'Bayar di Tempat (COD)', 'Reguler', 'Kirana Cibitung (ALDY SYAHPUTRA HARIANJA - 085776756791)'),
(7, 1, 7000.00, 'cancelled', '2025-10-13 17:06:43', 'Bayar di Tempat (COD)', 'Reguler', 'Kirana Cibitung (ALDY SYAHPUTRA HARIANJA - 085776756791)');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(10) UNSIGNED NOT NULL,
  `order_id` int(10) UNSIGNED NOT NULL,
  `product_id` int(10) UNSIGNED DEFAULT NULL,
  `quantity` int(10) UNSIGNED NOT NULL CHECK (`quantity` > 0),
  `price` decimal(10,2) NOT NULL CHECK (`price` >= 0),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `quantity`, `price`, `created_at`, `updated_at`) VALUES
(1, 1, 14, 1, 5000.00, '2025-10-13 14:02:11', NULL),
(2, 2, 14, 1, 5000.00, '2025-10-13 14:27:26', NULL),
(3, 3, 14, 1, 5000.00, '2025-10-13 14:29:51', NULL),
(4, 4, 14, 1, 5000.00, '2025-10-13 16:08:05', NULL),
(5, 4, 9, 1, 7000.00, '2025-10-13 16:08:05', NULL),
(6, 5, 14, 1, 5000.00, '2025-10-13 16:12:00', NULL),
(7, 6, 12, 1, 5000.00, '2025-10-13 16:16:35', NULL),
(8, 7, 15, 1, 7000.00, '2025-10-13 17:06:43', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `price` varchar(10) NOT NULL,
  `stock` int(10) UNSIGNED DEFAULT 0,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `description`, `price`, `stock`, `image`, `created_at`, `updated_at`) VALUES
(1, 'Sempol Ayam', '\"Hai, teman-teman pecinta jajanan! Siapa di sini yang selalu gagal menolak godaan Sempol Ayam?\r\n\r\nKami perkenalkan, Sempol Ayam yang akan membuat lidah kamu menyukai kelezatan sempol ayam!\r\n\r\nIni bukan sempol biasa. Kami hanya menggunakan Daging Ayam ASLI Pilihan, dicampur dengan bumbu rempah rahasia yang diolah dengan cinta. Hasilnya? Teksturnya kenyal, padat, dan juicy di setiap gigitan. Bagian luarnya dibalut dengan kocokan telur spesial, lalu digoreng hingga krispi emas kecokelatan.\r\n\r\nRasanya gurih maksimal, pas di lidah, dan aromanya... hmmm, dijamin bikin lapar! Apalagi kalau dicocol dengan Saus Sambal Khas kami yang pedas manisnya pas, satu tusuk pasti nggak akan cukup!\r\n\r\nIni adalah camilan yang sempurna untuk segala suasana: teman ngopi sore, pengganjal perut saat nugas, atau sajian seru saat kumpul keluarga.', '1000', 500, '1760168100708-89343941.png', '2025-10-11 07:35:00', NULL),
(2, 'Citul Ayam', '\"Siap-siap, karena ini bukan sekadar camilan, ini adalah Citul Ayam! Jajanan viral yang siap bikin lidah kamu happy dan ketagihan dengan kelezatannya!\r\n\r\nPernah dengar istilah \'Aci Tulang\'? Ya, ini dia inovasi street food paling seru!\r\n\r\nBayangkan sensasinya: Tekstur luar yang krispi renyah karena dibalut tepung roti spesial, begitu digigit langsung bertemu dengan adonan Aci (tapioka) yang super kenyal dan empuk.\r\n\r\nDan kejutan utamanya ada di dalam! Kami isi dengan Ayam Suwir Pilihan yang dimasak dengan bumbu rahasia. Rasanya gurih, pedas, dan beraroma full rempah yang meresap sempurna! Tak hanya itu, di tengahnya ada tulang ayam yang memberikan sensasi ngunyah yang unik dan nikmat.\r\n\r\nIni perpaduan sempurna:\r\n\r\n- Kriuk di luar (dari lapisan tepung roti).\r\n\r\n- Kenyal di tengah (dari adonan aci).\r\n\r\n- Gurih Pedas di inti (dari ayam suwir bumbu).\r\n\r\nCitul Ayam kami cocok banget buat teman nonton, pengganjal lapar, atau snack saat kumpul seru. Dijamin rasanya \'nendang\' dan membuat Anda ingin terus mengunyah sampai tulang terakhir!', '2500', 100, '1760168340545-473930732.png', '2025-10-11 07:39:00', NULL),
(3, 'Corndog', '\"Halo Teman-Teman pecinta jajan kekinian! Siap untuk merasakan sensasi street food Korea yang lagi viral, tapi dengan twist rasa yang Indonesia banget?\r\n\r\nIni dia: Corndog Tiga Rasa, di mana kamu nggak perlu pusing pilih mau rasa asin atau manis, karena kamu bisa dapatkan semuanya!\r\n\r\nBayangkan momen saat kamu menggigit corndog kami:\r\n\r\n- Suara \'Kriuk!\' yang pecah di telinga, berasal dari lapisan luar tepung roti yang super renyah dan gurih.\r\n\r\n- Adonan yang Fluffy dan Lembut menyambut lidahmu, menjadi pembatas sempurna antara rasa asin dan manis.\r\n\r\n- Tiga Dunia Rasa dalam Satu Tusuk!\r\n\r\nPilih Mood-mu Hari Ini:\r\n🍫 THE CHOCO LOVER (Corndog Cokelat): Buat kamu yang lagi butuh mood booster manis! Isian lembut yang dibalut adonan renyah, kemudian disiram lelehan saus cokelat premium. Rasanya nyoklat banget, manisnya pas, dijamin bikin happy!\r\n\r\n🧀 THE CHEESY HERO (Corndog Keju): Sensasi tarikan keju mozzarella yang molor panjanggg! Keju pilihan kami meleleh sempurna di dalam, memberikan rasa gurih creamy yang berpadu dengan gurihnya adonan. It\'s a cheese pull heaven!\r\n\r\n🌭 THE CLASSIC SAVORY (Corndog Sosis): Corndog klasik yang tak pernah salah! Sosis daging berkualitas, full protein, dibalut lapisan renyah. Sempurna dicocol dengan saus sambal dan mayo pedas manis. Ini camilan yang mengenyangkan sekaligus memuaskan!', '2500', 100, '1760168469918-266902467.png', '2025-10-11 07:41:09', NULL),
(4, 'Es Teh Poci', '\"Stop sebentar! Kalau Anda mencari kesegaran sejati yang murni dan dapat menghilangkan rasa haus kamu, dengan Harga 3.000 saja.\r\n\r\nKami perkenalkan, Es Teh Poci minuman sejuta umat yang tidak asing dikalangan zaman sekarang!\r\n\r\nIni bukan sekadar es teh biasa. Kami meracik setiap gelas dengan warisan rasa yang khas: Wangi, Sepet, Legi (Manis), dan Kentel (Kental)—itulah filosofi \'WASGITEL\' yang melegenda dari Tegal, yang kami hadirkan di setiap tegukan.\r\n\r\nApa Rahasia Kenikmatannya?\r\n1. Daun Teh Pilihan: Kami hanya menggunakan daun teh berkualitas tinggi, yang menghasilkan aroma melati (jasmine) yang sangat harum dan langsung menenangkan pikiran Anda.\r\n\r\n2. Gula Batu Asli: Bukan gula pasir biasa! Kami menggunakan Gula Batu yang mencair perlahan, memberikan rasa manis yang legit, murni, dan tidak menyengat di tenggorokan. Rasa manisnya pas, sangat seimbang dengan pekatnya teh.\r\n\r\n3. Segar Maksimal: Disajikan dingin, Es Teh Poci kami adalah penyegar dahaga terbaik di tengah terik matahari. Rasanya sepet (sedikit pahit khas teh) di awal, kemudian ditutup dengan rasa manis legi yang lembut.', '3000', 50, '1760168669945-56492710.png', '2025-10-11 07:44:29', '2025-10-11 12:32:18'),
(5, 'Es Teh Poci Jumbo', '\"Stop sebentar! Kalau Anda mencari kesegaran sejati yang murni dan dapat menghilangkan rasa haus kamu, dengan Harga 5.000 saja.\r\n\r\nKami perkenalkan, Es Teh Poci minuman sejuta umat yang tidak asing dikalangan zaman sekarang!\r\n\r\nIni bukan sekadar es teh biasa. Kami meracik setiap gelas dengan warisan rasa yang khas: Wangi, Sepet, Legi (Manis), dan Kentel (Kental)—itulah filosofi \'WASGITEL\' yang melegenda dari Tegal, yang kami hadirkan di setiap tegukan.\r\n\r\nApa Rahasia Kenikmatannya?\r\n1. Daun Teh Pilihan: Kami hanya menggunakan daun teh berkualitas tinggi, yang menghasilkan aroma melati (jasmine) yang sangat harum dan langsung menenangkan pikiran Anda.\r\n\r\n2. Gula Batu Asli: Bukan gula pasir biasa! Kami menggunakan Gula Batu yang mencair perlahan, memberikan rasa manis yang legit, murni, dan tidak menyengat di tenggorokan. Rasa manisnya pas, sangat seimbang dengan pekatnya teh.\r\n\r\n3. Segar Maksimal: Disajikan dingin, Es Teh Poci kami adalah penyegar dahaga terbaik di tengah terik matahari. Rasanya sepet (sedikit pahit khas teh) di awal, kemudian ditutup dengan rasa manis legi yang lembut.', '5000', 50, '1760168709984-883980472.png', '2025-10-11 07:45:09', '2025-10-11 12:32:31'),
(6, 'Es Teh Hijau', '\"Stop sebentar! Apakah Anda sering merasa stres, butuh fokus, atau sedang mencari cara alami untuk menjaga berat badan dan kesehatan?\r\n\r\nKami perkenalkan, Teh Hijau yang tidak hanya menyegarkan, tapi juga menjadi ritual harian untuk hidup yang lebih seimbang dan sehat hanya dengan Harga 3.000 saja!\r\n\r\nIni bukan sekadar minuman; ini adalah kebahagiaan dalam cangkir.\r\n\r\nApa yang Membuat Teh Hijau Kami Istimewa?\r\n🌿 Kualitas Premium yang Memikat:\r\nKami hanya memanen pucuk daun teh hijau terbaik yang diolah secara minimal. Hasilnya? Warna seduhan yang hijau cerah, aroma yang earthy, segar, dan menenangkan, serta rasa yang murni—tanpa rasa pahit yang berlebihan.\r\n\r\n🧘 Fokus & Zen Moment:\r\nDi setiap tegukan, Anda akan merasakan ketenangan yang datang dari L-Theanine alami, yang membantu meningkatkan fokus tanpa membuat jantung berdebar. Sempurna untuk menemani saat Anda bekerja, belajar, atau sekadar ingin me time.\r\n\r\n✨ Booster Kesehatan dan Kecantikan:\r\nTeh Hijau kami penuh antioksidan kuat (EGCG), yang dikenal ampuh untuk:\r\n\r\n1. Membantu Metabolisme: Cocok bagi Anda yang sedang menjalani program diet sehat.\r\n\r\n2. Mencerahkan Kulit: Antioksidan alami untuk kulit yang lebih sehat dari dalam.\r\n\r\n3. Detoks Alami: Membantu membersihkan tubuh dari racun harian.', '3000', 50, '1760168825936-890770916.png', '2025-10-11 07:47:05', '2025-10-11 12:32:45'),
(7, 'Es Teh Hijau Jumbo', '\"Stop sebentar! Apakah Anda sering merasa stres, butuh fokus, atau sedang mencari cara alami untuk menjaga berat badan dan kesehatan?\r\n\r\nKami perkenalkan, Teh Hijau yang tidak hanya menyegarkan, tapi juga menjadi ritual harian untuk hidup yang lebih seimbang dan sehat hanya dengan Harga 5.000 saja!\r\n\r\nIni bukan sekadar minuman; ini adalah kebahagiaan dalam cangkir.\r\n\r\nApa yang Membuat Teh Hijau Kami Istimewa?\r\n🌿 Kualitas Premium yang Memikat:\r\nKami hanya memanen pucuk daun teh hijau terbaik yang diolah secara minimal. Hasilnya? Warna seduhan yang hijau cerah, aroma yang earthy, segar, dan menenangkan, serta rasa yang murni—tanpa rasa pahit yang berlebihan.\r\n\r\n🧘 Fokus & Zen Moment:\r\nDi setiap tegukan, Anda akan merasakan ketenangan yang datang dari L-Theanine alami, yang membantu meningkatkan fokus tanpa membuat jantung berdebar. Sempurna untuk menemani saat Anda bekerja, belajar, atau sekadar ingin me time.\r\n\r\n✨ Booster Kesehatan dan Kecantikan:\r\nTeh Hijau kami penuh antioksidan kuat (EGCG), yang dikenal ampuh untuk:\r\n\r\n1. Membantu Metabolisme: Cocok bagi Anda yang sedang menjalani program diet sehat.\r\n\r\n2. Mencerahkan Kulit: Antioksidan alami untuk kulit yang lebih sehat dari dalam.\r\n\r\n3. Detoks Alami: Membantu membersihkan tubuh dari racun harian.', '5000', 50, '1760168856829-954018110.png', '2025-10-11 07:47:36', '2025-10-11 12:32:55'),
(8, 'Es GoodDay Freeze', '\"Panas? Gerah? Mood lagi di bawah nol? Stop scroll sebentar! Kamu butuh booster kesegaran yang instan, seru, dan pastinya bikin melek!\r\n\r\nKenalan dengan jagoan ngopi dingin paling viral: Es Good Day Freeze dengan Harga 5.000 saja!\r\n\r\nIni bukan kopi instan biasa, ini adalah solusi cepat buat kamu yang butuh kopi dingin tanpa harus ribet. Lupakan air panas, lupakan mixer, karena kopi ini diciptakan khusus buat kamu yang sat set!\r\n\r\nKeajaiban dalam Gelas:\r\n🧊 DILARUTKAN PAKAI AIR DINGIN? CUMA FREEZE JAWABANNYA! Ya, Anda tidak salah dengar. Cukup tuang bubuk Good Day Freeze, tambahkan air dingin atau es batu, aduk sebentar, dan voilà! Kopi dingin creamy siap dalam hitungan detik. Praktis banget buat kamu yang selalu on-the-go.\r\n\r\n🍦 PILIHAN RASA GOKIL YANG BIKIN KETAGIHAN! Good Day Freeze punya banyak rasa seru yang anti-mainstream dan cocok untuk segala mood kamu:\r\n\r\n- Mocafrio: Rasa moka yang rich dan menyegarkan. Klasik, tapi dinginnya bikin nagih!\r\n\r\n- Cookies \'n Cream: Manis, creamy, dengan sensasi biskuit yang unik. Cocok buat yang suka kopi dessert!\r\n\r\n- Hazelnut Macchiato: Aroma nutty yang mewah berpadu sempurna dengan kopi dingin yang lembut. Serasa ngopi di kafe mahal!', '5000', 25, '1760168981528-856892084.png', '2025-10-11 07:49:41', '2025-10-11 12:33:07'),
(9, 'Es GoodDay Freeze Jumbo', '\"Panas? Gerah? Mood lagi di bawah nol? Stop scroll sebentar! Kamu butuh booster kesegaran yang instan, seru, dan pastinya bikin melek!\r\n\r\nKenalan dengan jagoan ngopi dingin paling viral: Es Good Day Freeze dengan Harga 7.000 saja!\r\n\r\nIni bukan kopi instan biasa, ini adalah solusi cepat buat kamu yang butuh kopi dingin tanpa harus ribet. Lupakan air panas, lupakan mixer, karena kopi ini diciptakan khusus buat kamu yang sat set!\r\n\r\nKeajaiban dalam Gelas:\r\n🧊 DILARUTKAN PAKAI AIR DINGIN? CUMA FREEZE JAWABANNYA! Ya, Anda tidak salah dengar. Cukup tuang bubuk Good Day Freeze, tambahkan air dingin atau es batu, aduk sebentar, dan voilà! Kopi dingin creamy siap dalam hitungan detik. Praktis banget buat kamu yang selalu on-the-go.\r\n\r\n🍦 PILIHAN RASA GOKIL YANG BIKIN KETAGIHAN! Good Day Freeze punya banyak rasa seru yang anti-mainstream dan cocok untuk segala mood kamu:\r\n\r\n- Mocafrio: Rasa moka yang rich dan menyegarkan. Klasik, tapi dinginnya bikin nagih!\r\n\r\n- Cookies \'n Cream: Manis, creamy, dengan sensasi biskuit yang unik. Cocok buat yang suka kopi dessert!\r\n\r\n- Hazelnut Macchiato: Aroma nutty yang mewah berpadu sempurna dengan kopi dingin yang lembut. Serasa ngopi di kafe mahal!', '7000', 24, '1760169006755-698753669.png', '2025-10-11 07:50:06', '2025-10-13 16:08:05'),
(10, 'Es GoodDay Cappucino', '\"Pernah ingin menikmati cappuccino selembut buatan barista, tapi malas antri dan dompet lagi kritis? Sekarang tidak perlu khawatir lagi dengan Harga 5.000 saja!\r\n\r\nKami hadirkan Es Cappuccino Good Day dengan kenikmatan kopi ala kafe yang bisa kamu nikmati kapan saja, di mana saja!\r\n\r\nIni adalah minuman yang diracik khusus untuk kamu yang tahu betul cara menikmati hidup: praktis, enak, dan happy terus!\r\n\r\nKeunikan yang Bikin Kamu Langsung Jatuh Cinta:\r\n☕ Busa Tebal yang Creamy Maksimal: Kami menggunakan teknik rahasia (dan sentuhan ajaib bubuk Good Day) untuk menghasilkan lapisan busa cappuccino yang tebal, lembut, dan creamy saat dingin. Setiap sedotan adalah sensasi velvet di lidah!\r\n🍫 Granul Cokelat ASLI: Ini dia pembeda utamanya! Di atas foam tebal itu, kami taburkan cokelat granul khas Good Day yang renyah dan lumer. Rasanya? Sweet dan nutty yang bikin ketagihan!\r\n✨ Perpaduan Rasa Sempurna: Kombinasi kopi yang smooth, susu yang lembut, dan manis yang pas menciptakan harmoni rasa yang sangat seimbang. Bukan kopi pahit, bukan juga minuman kemanisan. Pokoknya, PAS BANGET!\r\n🧊 Dingin yang Menyegarkan: Disajikan dengan es batu melimpah, Es Cappuccino ini adalah booster semangat yang instan. Cocok jadi teman ngerjain tugas, nongkrong bareng gengs, atau sekadar self-reward di siang hari.', '5000', 25, '1760169096838-697347385.png', '2025-10-11 07:51:36', '2025-10-11 12:33:24'),
(11, 'Es GoodDay Cappucino Jumbo', '\"Pernah ingin menikmati cappuccino selembut buatan barista, tapi malas antri dan dompet lagi kritis? Sekarang tidak perlu khawatir lagi dengan Harga 7.000 saja!\r\n\r\nKami hadirkan Es Cappuccino Good Day dengan kenikmatan kopi ala kafe yang bisa kamu nikmati kapan saja, di mana saja!\r\n\r\nIni adalah minuman yang diracik khusus untuk kamu yang tahu betul cara menikmati hidup: praktis, enak, dan happy terus!\r\n\r\nKeunikan yang Bikin Kamu Langsung Jatuh Cinta:\r\n☕ Busa Tebal yang Creamy Maksimal: Kami menggunakan teknik rahasia (dan sentuhan ajaib bubuk Good Day) untuk menghasilkan lapisan busa cappuccino yang tebal, lembut, dan creamy saat dingin. Setiap sedotan adalah sensasi velvet di lidah!\r\n🍫 Granul Cokelat ASLI: Ini dia pembeda utamanya! Di atas foam tebal itu, kami taburkan cokelat granul khas Good Day yang renyah dan lumer. Rasanya? Sweet dan nutty yang bikin ketagihan!\r\n✨ Perpaduan Rasa Sempurna: Kombinasi kopi yang smooth, susu yang lembut, dan manis yang pas menciptakan harmoni rasa yang sangat seimbang. Bukan kopi pahit, bukan juga minuman kemanisan. Pokoknya, PAS BANGET!\r\n🧊 Dingin yang Menyegarkan: Disajikan dengan es batu melimpah, Es Cappuccino ini adalah booster semangat yang instan. Cocok jadi teman ngerjain tugas, nongkrong bareng gengs, atau sekadar self-reward di siang hari.', '7000', 25, '1760169122096-87386022.png', '2025-10-11 07:52:02', '2025-10-11 12:33:35'),
(12, 'Es Jeruk Peras', '\"Panasnya hari sering kali membuat energi terasa terkuras, bukan? Saatnya Anda memanjakan diri dengan kesegaran murni yang nggak cuma enak, tapi juga menyehatkan!\r\n\r\nKami perkenalkan Es Jeruk Peras segelas booster Vitamin C alami yang hadir untuk mencerahkan mood dan harimu dengan Harga 5.000 saja!\r\n\r\n🍊 Perasan Jeruk ASLI 100% (Bukan Sirup Kaleng!): Kami hanya menggunakan Jeruk Pilihan Terbaik yang dipetik matang sempurna. Setiap tetesnya adalah perasan murni, langsung dari buahnya. Rasakan perbedaannya: kesegaran asli jeruk, bukan pemanis buatan!\r\n⚡ Suntikan Vitamin C Instan: Lupakan suplemen! Segelas Es Jeruk Peras kami adalah benteng alami untuk daya tahan tubuhmu. Sekali teguk, Anda langsung merasakan sensasi fresh yang mengusir rasa lelah dan mengembalikan semangat.\r\n☀️ Keseimbangan Rasa Sempurna: Kombinasi rasa manis alami dari jeruk dengan sedikit sentuhan asam yang menyegarkan diracik sempurna. Disajikan dengan es batu kristal yang dingin, minuman ini dijamin membuat tenggorokan Anda plong!', '5000', 24, '1760169224650-344007252.png', '2025-10-11 07:53:44', '2025-10-13 16:16:35'),
(13, 'Jeruk Peras Hangat', '\"Saat hujan turun rintik-rintik, atau ketika tubuh mulai terasa kurang fit, apa yang paling Anda butuhkan? Bukan cuma minuman, tapi kehangatan yang menenangkan dan perlindungan alami dari dalam.\r\n\r\nKami hadirkan Jeruk Peras Hangat ramuan klasik yang diolah sempurna untuk memberikan kenyamanan maksimal bagi tubuh dan jiwa Anda dengan Harga 5.000 saja.\r\n\r\nKeistimewaan yang Membuat Hati dan Tubuh Anda Damai:\r\n🔥 Kehangatan Menyeluruh yang Melegakan: Lupakan kopi yang keras! Minuman ini memberikan sensasi hangat yang lembut, perlahan menjalar dari tenggorokan hingga ke perut. Sangat sempurna sebagai teman santai di malam hari atau penghangat pagi yang mendung.\r\n🛡️ Benteng Imunitas Alami: Dibuat dari Jeruk Pilihan Terbaik yang baru diperas, minuman ini adalah sumber Vitamin C alami yang melimpah. Ini bukan cuma minuman, tapi juga senjata rahasia Anda untuk menjaga daya tahan tubuh agar tetap prima dan tidak mudah sakit.\r\n🍯 Sentuhan Manis Alami (Opsional Madu Murni): Rasa asam segar jeruk yang berpadu dengan uap hangat akan semakin sempurna dengan sedikit sentuhan pemanis alami. Anda bisa memilih gula tebu murni atau madu premium kami, menambah khasiat sekaligus cita rasa yang smooth dan menenangkan.\r\n💤 Ritual Sebelum Tidur yang Sempurna: Panas yang pas dan aroma jeruk yang segar membantu merilekskan pikiran. Nikmati Jeruk Peras Hangat ini sebelum tidur, dan rasakan tidur yang lebih nyenyak dan berkualitas.', '5000', 25, '1760169304207-266895060.png', '2025-10-11 07:55:04', '2025-10-11 12:33:51'),
(14, 'Es Milo', '\"Cuaca panas? Energi mulai drop? Lupakan minuman manis biasa yang hanya bikin haus sesaat. Anda butuh BOOSTER cokelat dingin yang creamy dan nggak pelit rasa dengan Harga 5.000 saja!\r\n\r\nKami perkenalkan Es Milo versi terbaik dari minuman masa kecil favorit Anda! Ini adalah minuman yang diracik untuk memuaskan hasrat cokelat dingin Anda hingga tetes terakhir!\r\n\r\nMengapa Es Milo Kami Bikin Ketagihan?\r\n🍫 Kental Maksimal, Cokelat Nendang: Kami menyeduh Milo dengan takaran khusus, menghasilkan cairan cokelat yang kental, gurih, dan malty sempurna. Rasanya bukan air cokelat encer, tapi cita rasa Milo yang full body!\r\n\r\n🧊 Dinginnya Bikin Melek Seketika: Disajikan dengan es batu kristal yang fresh, Es Milo ini langsung memberikan sensasi dingin yang menyegarkan. Sempurna untuk mengusir gerah, rasa kantuk, dan bad mood dalam satu kali seruput.\r\n\r\n🏔️ [Jika Menjual Versi Dinosaurus/Jumbo, gunakan poin ini]: Gunung Milo yang Melimpah! Ini dia puncaknya! Di bagian atas, kami berikan taburan bubuk Milo murni yang menggunung! Dinosaurus kami benar-benar ganas cokelatnya. Setiap sedotan, Anda akan merasakan crunchy bubuk yang lumer bersama creamy-nya susu. Dijamin puas!\r\n\r\n🥳 Minuman Happy Sepanjang Hari: Es Milo bukan hanya untuk anak-anak, ini adalah energy drink untuk semua yang berjiwa muda! Bawa Es Milo kami, dan rasakan vibes semangat, happy, dan siap menaklukkan hari!', '5000', 20, '1760169393036-905134914.png', '2025-10-11 07:56:33', '2025-10-13 16:12:00'),
(15, 'Es Milo Jumbo', '\"Cuaca panas? Energi mulai drop? Lupakan minuman manis biasa yang hanya bikin haus sesaat. Anda butuh BOOSTER cokelat dingin yang creamy dan nggak pelit rasa dengan Harga 7.000 saja!\r\n\r\nKami perkenalkan Es Milo versi terbaik dari minuman masa kecil favorit Anda! Ini adalah minuman yang diracik untuk memuaskan hasrat cokelat dingin Anda hingga tetes terakhir!\r\n\r\nMengapa Es Milo Kami Bikin Ketagihan?\r\n🍫 Kental Maksimal, Cokelat Nendang: Kami menyeduh Milo dengan takaran khusus, menghasilkan cairan cokelat yang kental, gurih, dan malty sempurna. Rasanya bukan air cokelat encer, tapi cita rasa Milo yang full body!\r\n\r\n🧊 Dinginnya Bikin Melek Seketika: Disajikan dengan es batu kristal yang fresh, Es Milo ini langsung memberikan sensasi dingin yang menyegarkan. Sempurna untuk mengusir gerah, rasa kantuk, dan bad mood dalam satu kali seruput.\r\n\r\n🏔️ [Jika Menjual Versi Dinosaurus/Jumbo, gunakan poin ini]: Gunung Milo yang Melimpah! Ini dia puncaknya! Di bagian atas, kami berikan taburan bubuk Milo murni yang menggunung! Dinosaurus kami benar-benar ganas cokelatnya. Setiap sedotan, Anda akan merasakan crunchy bubuk yang lumer bersama creamy-nya susu. Dijamin puas!\r\n\r\n🥳 Minuman Happy Sepanjang Hari: Es Milo bukan hanya untuk anak-anak, ini adalah energy drink untuk semua yang berjiwa muda! Bawa Es Milo kami, dan rasakan vibes semangat, happy, dan siap menaklukkan hari!', '7000', 24, '1760169419273-476611954.png', '2025-10-11 07:56:59', '2025-10-13 17:06:43');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `role` enum('user','admin') NOT NULL DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `phone`, `address`, `role`, `created_at`, `updated_at`) VALUES
(1, 'ALDY SYAHPUTRA HARIANJA', 'aldy@gmail.com', '$2a$10$EVZUnibO9WJXj17XAz37P.f3Mo2OsDol6ZDhfaWALXHV1M2r964Ie', '085776756791', 'Kirana Cibitung', 'user', '2025-10-09 11:17:07', NULL),
(3, 'Admin', 'admin@gmail.com', '$2a$10$K.KvdTjWnNrT.g6kCk4tceNC7pThkepfHWQhcEfDJKbD3dPEDtvmW', NULL, NULL, 'admin', '2025-10-09 11:52:10', NULL),
(5, 'ALWI ASSEGAF HARIANJA', 'alwi@gmail.com', '$2a$10$pGKSNeSPQ6vrxr621.d/SuDCdBMM2yPLskX363FCzO9xpzOQZRuQ6', '0812312836', 'kajgsajd', 'user', '2025-10-13 13:48:11', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user_id` (`user_id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_product_id` (`product_id`),
  ADD KEY `idx_order_id` (`order_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
