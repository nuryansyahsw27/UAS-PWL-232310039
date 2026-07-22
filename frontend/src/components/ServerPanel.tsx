interface Props {
  servers: any[];
}

export default function ServerPanel({
  servers,
}: Props) {
  return (
    <div
      className="
      h-full
      bg-slate-900/80
      backdrop-blur-sm
      border
      border-slate-700/50
      rounded-2xl
      p-5
      shadow-lg
      overflow-hidden
      "
    >
      <div className="mb-4">
        <h2 className="text-2xl font-bold">
          Registered Servers
        </h2>

        <p className="text-slate-400 text-sm">
          Infrastructure Inventory
        </p>
      </div>

      <div
        className="
        overflow-y-auto
        h-[calc(100%-60px)]
        "
      >
        <table className="w-full">
          <thead>
            <tr
              className="
              border-b
              border-slate-700
              text-slate-400
              text-sm
              "
            >
              <th className="text-left py-3 px-3">
                Hostname
              </th>

              <th className="text-left py-3 px-3">
                IP Address
              </th>

              <th className="text-left py-3 px-3">
                Environment
              </th>
            </tr>
          </thead>

          <tbody>
            {servers?.map(
              (server) => (
                <tr
                  key={server.id}
                  className="
                  border-b
                  border-slate-800
                  hover:bg-slate-800/50
                  transition
                  "
                >
                  <td className="px-3 py-3 font-medium">
                    {
                      server.hostname
                    }
                  </td>

                  <td className="px-3 py-3 text-slate-300">
                    {
                      server.ip_address
                    }
                  </td>

                  <td className="px-3 py-3">
                    <span
                      className="
                      px-3
                      py-1
                      rounded-full
                      bg-cyan-500/15
                      text-cyan-400
                      text-xs
                      "
                    >
                      {
                        server.environment
                      }
                    </span>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}