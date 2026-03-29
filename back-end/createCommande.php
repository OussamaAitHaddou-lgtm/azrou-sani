<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

require "db.php";
$data = json_decode(file_get_contents("php://input"), true);

$produit_id = $data['produit_id'] ?? null;
$user_id = $data['user_id'] ?? null;
$quantite = $data['quantite'] ?? 0;

if (!$produit_id || !$user_id || $quantite <= 0) {
    echo json_encode(["error" => "Données invalides"]);
    exit;
}

/* 1️⃣ نجيب الثمن من قاعدة البيانات */
$stmt = $pdo->prepare("SELECT prix_unitaire_ht, stock_actuel FROM produits WHERE id = ?");
$stmt->execute([$produit_id]);
$produit = $stmt->fetch();

if (!$produit) {
    echo json_encode(["error" => "Produit introuvable"]);
    exit;
}

/* 2️⃣ نتحقق من stock */
if ($quantite > $produit['stock_actuel']) {
    echo json_encode(["error" => "Stock insuffisant"]);
    exit;
}

/* 3️⃣ نحسب prix total */
$prix_total = $produit['prix_unitaire_ht'] * $quantite;

/* 4️⃣ نسجل commande */
$stmt = $pdo->prepare("
    INSERT INTO commandes (produit_id, user_id, quantite, prix_total)
    VALUES (?, ?, ?, ?)
");

$stmt->execute([$produit_id, $user_id, $quantite, $prix_total]);

/* 5️⃣ ننقص stock */
$stmt = $pdo->prepare("
    UPDATE produits 
    SET stock_actuel = stock_actuel - ?
    WHERE id = ?
");

$stmt->execute([$quantite, $produit_id]);

echo json_encode(["message" => "Commande enregistrée avec succès"]);
