<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require "db.php";

$response = ["success" => false];

try {

    // 📸 Upload image
    $imageName = null;

    if (isset($_FILES['image_principale']) && $_FILES['image_principale']['error'] === 0) {

        $imageTmp = $_FILES['image_principale']['tmp_name'];
        $imageName = time() . "_" . basename($_FILES['image_principale']['name']);

        move_uploaded_file($imageTmp, "uploads/" . $imageName);
    }

    $sql = "INSERT INTO produits 
    (categorie_id, code_produit, nom, description_courte,
     longueur_cm, largeur_cm, hauteur_cm, poids_kg,
     prix_unitaire_ht, stock_actuel, image_principale)
    VALUES (?,?,?,?,?,?,?,?,?,?,?)";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        $_POST['categorie_id'] ?? null,
        $_POST['code_produit'],
        $_POST['nom'],
        $_POST['description_courte'] ?? null,
        $_POST['longueur_cm'] ?? null,
        $_POST['largeur_cm'] ?? null,
        $_POST['hauteur_cm'] ?? null,
        $_POST['poids_kg'] ?? null,
        $_POST['prix_unitaire_ht'],
        $_POST['stock_actuel'] ?? 0,
        $imageName
    ]);

    $response["success"] = true;
    $response["message"] = "Produit ajouté avec succès ✅";

} catch (Exception $e) {

    $response["message"] = $e->getMessage();
}

echo json_encode($response);
