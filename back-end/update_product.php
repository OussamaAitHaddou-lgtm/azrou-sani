<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require "db.php";

$id = $_POST['id'] ?? 0;
$nom = $_POST['nom'] ?? '';
$code_produit = $_POST['code_produit'] ?? '';
$description_courte = $_POST['description_courte'] ?? '';
$prix_unitaire_ht = $_POST['prix_unitaire_ht'] ?? '';
$stock_actuel = $_POST['stock_actuel'] ?? '';
$categorie_id = $_POST['categorie_id'] ?? '';
$image_principale = $_FILES['image_principale']['name'] ?? '';

if (!$id || !$nom || !$code_produit) {
    echo json_encode(["success" => false, "message" => "Champs obligatoires manquants"]);
    exit;
}

// Gérer l'upload de l'image si nécessaire
if ($image_principale) {
    $target_dir = "uploads/";
    $target_file = $target_dir . basename($image_principale);
    move_uploaded_file($_FILES['image_principale']['tmp_name'], $target_file);
    $stmt = $pdo->prepare("UPDATE produits SET nom=?, code_produit=?, description_courte=?, prix_unitaire_ht=?, stock_actuel=?, categorie_id=?, image_principale=? WHERE id=?");
    $stmt->execute([$nom, $code_produit, $description_courte, $prix_unitaire_ht, $stock_actuel, $categorie_id, $image_principale, $id]);
} else {
    $stmt = $pdo->prepare("UPDATE produits SET nom=?, code_produit=?, description_courte=?, prix_unitaire_ht=?, stock_actuel=?, categorie_id=? WHERE id=?");
    $stmt->execute([$nom, $code_produit, $description_courte, $prix_unitaire_ht, $stock_actuel, $categorie_id, $id]);
}

echo json_encode(["success" => true, "message" => "Produit mis à jour"]);
