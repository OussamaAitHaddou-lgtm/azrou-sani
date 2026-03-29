<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// معالجة preflight request ديال React
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require "db.php";

$response = ["success" => false];

try {

    // نتأكد أن الطلب DELETE
    if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
        throw new Exception("Méthode non autorisée");
    }

    $id = isset($_GET['id']) ? intval($_GET['id']) : 0;

    if ($id <= 0) {
        throw new Exception("ID invalide");
    }

    // نجيب الصورة
    $stmt = $pdo->prepare("SELECT image_principale FROM produits WHERE id = ?");
    $stmt->execute([$id]);
    $produit = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$produit) {
        throw new Exception("Produit introuvable");
    }

    // حذف الصورة إل
    
    if (!empty($produit['image_principale'])) {
        $imagePath = __DIR__ . "/uploads/" . $produit['image_principale'];
        if (file_exists($imagePath)) {
            unlink($imagePath);
        }
    }

    // حذف المنتج
    $stmt = $pdo->prepare("DELETE FROM produits WHERE id = ?");
    $stmt->execute([$id]);

    $response["success"] = true;
    $response["message"] = "Produit supprimé avec succès";

} catch (Exception $e) {
    $response["message"] = $e->getMessage();
}

echo json_encode($response);
