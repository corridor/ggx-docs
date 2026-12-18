# OneLogin
Source: https://docs.genguardx.ai/integrations/sso/onelogin/
Markdown: https://docs.genguardx.ai/integrations/sso/onelogin/index.md
Description: Connect OneLogin as the SAML identity provider so users sign in to GGX with their OneLogin accounts.

[OneLogin](https://www.onelogin.com/) is an identity provider. In GGX it is one of four SAML providers that share the **Configure SSO** dialog. GGX lists it with the description "Integrate with OneLogin identity solutions".

## What it does in GGX

- Lets users sign in to GGX with their OneLogin account through the **SSO** button on the sign-in page.
- Can fill the username, email, name, title, department and project roles of a user from the attributes OneLogin sends.

## How to connect

1. In GGX, open **Org Settings → Integrations → Single Sign On (SSO)** and select **OneLogin**. The **Configure SSO** dialog opens.
2. Copy the **Entity ID** and the **Assertion Consumer Service (ACS) URL** from the dialog into the SAML application you create in OneLogin. Use OneLogin's own documentation for that step.
3. From OneLogin, copy the identity provider's entity ID, its single sign-on URL and its X.509 certificate into **Identity Provider Entity ID**, **Single Sign-On Service URL** and **X.509 Certificate Hash**.
4. Under **Attribute Mapping**, choose for **Username** and **User Email** whether GGX uses the Name ID or an attribute, and enter the attribute names OneLogin sends.
5. Optionally select **Assign Project Roles from SAML** and enter the role attribute.
6. Select **Save**.

All fields are described in [Single Sign-On (SAML)](https://docs.genguardx.ai/integrations/sso/).

## Notes

- GGX has no OneLogin-specific fields. The dialog is the same for every SAML provider, so the exact names of the values on the OneLogin side come from OneLogin's documentation.
- For server-side settings of a self-hosted installation, see [SAML Single Sign-On](https://docs.genguardx.ai/technology/self-hosting/configurations/saml/).
