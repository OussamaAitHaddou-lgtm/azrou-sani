<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

require "db.php";
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["error" => "Données invalides"]);
    exit;
}

$client_id = $data['client_id'] ?? null;
$nom = $data['nom_complet'] ?? '';
$email = $data['email'] ?? '';
$telephone = $data['telephone'] ?? '';
$message = $data['message'] ?? '';

if (!$client_id || !$nom || !$email) {
    echo json_encode(["error" => "Champs obligatoires manquants"]);
    exit;
}

$stmt = $pdo->prepare("
    INSERT INTO demandes_devis 
    (client_id, nom_complet, email, telephone, message)
    VALUES (?, ?, ?, ?, ?)
");

$success = $stmt->execute([
    $client_id,
    $nom,
    $email,
    $telephone,
    $message
]);

if ($success) {
    echo json_encode(["message" => "Demande envoyée avec succès"]);
} else {
    echo json_encode(["error" => "Erreur lors de l'envoi"]);
}
