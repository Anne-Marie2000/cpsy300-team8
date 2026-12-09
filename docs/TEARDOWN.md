# Team 8 teardown

Anne Marie Dorscht runs this in Azure Cloud Shell (Bash) after the live presentation.

```bash
RG=rg-cpsy300-project-team8
APP=fn-recipes-team8-4821
CA=ca-recipes-team8
LANGRES=lang-recipes-team8-4821
# 1 · AI Language: note its region, delete it, then purge it
#     (a deleted Language resource stays "soft-deleted" for 48 hours unless purged)
LANG_LOC=$(az cognitiveservices account show -g $RG -n $LANGRES --query location -o tsv)
az cognitiveservices account delete -g $RG -n $LANGRES
az cognitiveservices account purge -g $RG -n $LANGRES -l $LANG_LOC
# 2 · Bonus only: Key Vault - delete, then purge (remove the # to run these)
# az keyvault delete -n kv-team8-4821
# az keyvault purge -n kv-team8-4821
# az keyvault list-deleted -o table
# 3 · Everything else: the whole project resource group (5 to 15 minutes)
az group delete -n $RG --yes
# 4 · The proof (screenshot 9)
az group list -o table
az cognitiveservices account list-deleted -o table
```

- The four assignments name the Team 8 resource group, Function App, Container App and Language resource.
- `az cognitiveservices account show` records the Language resource’s region for the purge.
- `az cognitiveservices account delete` soft-deletes the Language resource.
- `az cognitiveservices account purge` permanently removes the soft-deleted Language resource.
- `az keyvault delete` soft-deletes the bonus vault, if created.
- `az keyvault purge` permanently removes the bonus vault, if created.
- `az keyvault list-deleted` lists soft-deleted vaults so the host can verify the purge.
- `az group delete` removes the Team 8 resource group and its remaining resources.
- `az group list` confirms the Team 8 resource group is gone.
- `az cognitiveservices account list-deleted` confirms the Team 8 Language resource is absent from the deleted accounts list.

Capture both lists for screenshot 9. In GitHub, go to **Settings → Developer settings → OAuth Apps → cpsy300-team8-signin → Delete application** and capture screenshot 10. Keep the repository.
