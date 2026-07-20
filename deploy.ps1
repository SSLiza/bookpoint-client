$scope = "shajedasultanaliza2002-3000s-projects"
$backend_url = "https://bookpoint-server.vercel.app"

$env_vars = @{
    "NEXT_PUBLIC_API_URL"          = "$backend_url/api"
    "NEXT_PUBLIC_BETTER_AUTH_URL"  = $backend_url
}

foreach ($key in $env_vars.Keys) {
    $value = $env_vars[$key]
    Write-Host "Adding $key = $value"
    $value | npx vercel env add $key production --scope $scope --force 2>&1
}

Write-Host "Env vars set. Deploying frontend..."
npx vercel --prod --yes --scope $scope
