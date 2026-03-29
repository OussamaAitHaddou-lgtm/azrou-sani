<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, PUT');
header('Access-Control-Allow-Headers: Content-Type');

require_once '../config/database.php';

session_start();

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Non authentifié']);
    exit;
}

$user_id = $_SESSION['user_id'];
$nom = $data['nom'] ?? '';
$email = $data['email'] ?? '';
$telephone = $data['telephone'] ?? '';
$adresse = $data['adresse'] ?? '';
$ville = $data['ville'] ?? '';
$code_postal = $data['code_postal'] ?? '';

try {
    $stmt = $pdo->prepare("
        UPDATE clients 
        SET nom = ?, email = ?, telephone = ?, adresse = ?, ville = ?, code_postal = ?
        WHERE id = ?
    ");
    $stmt->execute([$nom, $email, $telephone, $adresse, $ville, $code_postal, $user_id]);
    
    echo json_encode(['success' => true, 'message' => 'Profil mis à jour avec succès']);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Erreur lors de la mise à jour']);
}
?>