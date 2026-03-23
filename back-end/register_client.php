<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require "db.php";

$data = json_decode(file_get_contents("php://input"));

if(
    !empty($data->nom) &&
    !empty($data->email) &&
    !empty($data->mot_de_passe)
){

    // Vérifier si email existe déjà
    $check = $pdo->prepare("SELECT id FROM clients WHERE email = ?");
    $check->execute([$data->email]);

    if($check->rowCount() > 0){
        echo json_encode([
            "status" => "error",
            "message" => "Email déjà utilisé"
        ]);
        exit;
    }

    // Hash password
    $hashedPassword = password_hash($data->mot_de_passe, PASSWORD_DEFAULT);

    // Insert client
    $stmt = $pdo->prepare("
        INSERT INTO clients (nom, entreprise, email, telephone, adresse, mot_de_passe)
        VALUES (?, ?, ?, ?, ?, ?)
    ");

    $stmt->execute([
        $data->nom,
        $data->entreprise ?? null,
        $data->email,
        $data->telephone ?? null,
        $data->adresse ?? null,
        $hashedPassword
    ]);

    echo json_encode([
        "status" => "success",
        "message" => "Inscription réussie"
    ]);

} else {

    echo json_encode([
        "status" => "error",
        "message" => "Champs obligatoires manquants"
    ]);
}
?>
