import { AlertTriangle, Globe, Server, ShieldAlert } from "lucide-react";

export function DeploymentIssues() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-border bg-card p-8 md:p-10 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-destructive">
              <AlertTriangle className="w-3.5 h-3.5" />
              Deployment Suspended
            </span>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              HTTP 503 &bull; Service Temporarily Unavailable
            </p>
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-3">
          Deployment Issues Detected
        </h1>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
          This website is currently offline due to unresolved deployment and
          infrastructure billing.
        </p>

        {/* <div className="space-y-3 mb-6">
          <div className="flex items-start gap-3.5 rounded-xl border border-border bg-muted/40 p-4">
            <Globe className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-foreground">
                  Domain Renewal
                </h2>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-destructive/10 text-destructive shrink-0">
                  Payment Pending
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Domain registration renewal has not been settled, affecting
                active domain routing and DNS continuity.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-xl border border-border bg-muted/40 p-4">
            <Server className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-foreground">
                  Server &amp; Hosting Payment
                </h2>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-destructive/10 text-destructive shrink-0">
                  Payment Pending
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Server hosting and deployment runtime fees are currently unpaid,
                preventing the application from being served.
              </p>
            </div>
          </div>
        </div> */}

        {/* <div className="rounded-xl border border-border bg-background p-4 text-xs text-muted-foreground leading-relaxed">
          <strong className="text-foreground font-semibold">
            Site Administrator Notice:
          </strong>{" "}
          Please ensure that all domain and server hosting payments are
          completed promptly to restore the website's availability. Once the
          necessary payments are settled, the deployment will resume, and the
          site will be accessible again.
        </div> */}

        <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground font-mono">
          <span>ERR_DEPLOYMENT_SUSPENDED</span>
          {/* <span>STATUS: BILLING_HOLD</span> */}
        </div>
      </div>
    </main>
  );
}
