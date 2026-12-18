# tv-order — trial form (idea 23)

The three pages carry a trial form: name, phone, device, package → writes a «جديد» row into the Sheet tab «Clients TV commands».

1. In the Sheet's Apps Script add the handler in apps-script-trial-form.gs to doPost and redeploy the Web App.
2. Set the /exec URL as TRIAL_FORM_ENDPOINT in index.html, fr/index.html and en/index.html.
3. While TRIAL_FORM_ENDPOINT is empty the form opens WhatsApp with the details filled in.
