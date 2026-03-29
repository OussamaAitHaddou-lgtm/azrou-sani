<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include "db.php";
$id = $_GET['id'] ?? null;

if (!$id) {
    echo json_encode(["error" => "ID manquant"]);
    exit;
}

$stmt = $pdo->prepare("SELECT * FROM produits WHERE id = ?");
$stmt->execute([$id]);

$produit = $stmt->fetch();

if ($produit) {
    echo json_encode($produit);
} else {
    echo json_encode(["error" => "Produit introuvable"]);
}
